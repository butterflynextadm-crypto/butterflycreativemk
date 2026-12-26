/**
 * Netlify Serverless Function — Integração Segura com Butterfly CRM AI
 *
 * Requisitos atendidos:
 * - Validação estrita no servidor
 * - Proteção contra spam (honeypot + tamanho máximo)
 * - Prevenção de duplicidade via chave de idempotência (SHA-256)
 * - Credenciais exclusivamente via variáveis de ambiente (CRM_API_URL, CRM_API_TOKEN)
 * - Registro técnico de falhas sem exposição de dados pessoais (PII)
 * - Nunca retorna sucesso falso se a integração não estiver configurada ou falhar
 */

const crypto = require("crypto");

const MAX_LEN = {
  nome: 120,
  empresa: 120,
  segmento: 80,
  whatsapp: 25,
  email: 160,
  servico: 120,
  mensagem: 1500,
  origem_lead: 80,
  campanha_origem: 120,
  pagina_origem: 120
};

function sanitizeText(value, limit) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, limit);
}

function buildIdempotencyKey(phoneDigits, servico) {
  // Janela de 10 minutos para evitar registros duplicados por clique repetido
  const tenMinBucket = Math.floor(Date.now() / (10 * 60 * 1000));
  return crypto
    .createHash("sha256")
    .update(`${phoneDigits}|${servico.toLowerCase()}|${tenMinBucket}`)
    .digest("hex");
}

exports.handler = async function handler(event) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ ok: false, error: "METHOD_NOT_ALLOWED" })
    };
  }

  const crmApiUrl = process.env.CRM_API_URL || "";
  const crmApiToken = process.env.CRM_API_TOKEN || "";

  if (!crmApiUrl || !crmApiToken) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({
        ok: false,
        configured: false,
        error: "CRM_INTEGRATION_NOT_CONFIGURED"
      })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch (err) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: "INVALID_JSON_PAYLOAD" })
    };
  }

  // Proteção antispam (honeypot)
  if (body["bot-field"] && String(body["bot-field"]).trim() !== "") {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: "SPAM_REJECTED" })
    };
  }

  const nome = sanitizeText(body.nome, MAX_LEN.nome);
  const whatsappRaw = sanitizeText(body.whatsapp, MAX_LEN.whatsapp);
  const phoneDigits = whatsappRaw.replace(/\D/g, "");
  const email = sanitizeText(body.email, MAX_LEN.email);
  const servico = sanitizeText(body.servico, MAX_LEN.servico) || "Não especificado";

  if (nome.length < 2 || phoneDigits.length < 10 || phoneDigits.length > 13) {
    return {
      statusCode: 422,
      headers,
      body: JSON.stringify({ ok: false, error: "VALIDATION_FAILED" })
    };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      statusCode: 422,
      headers,
      body: JSON.stringify({ ok: false, error: "INVALID_EMAIL" })
    };
  }

  const idempotencyKey = buildIdempotencyKey(phoneDigits, servico);
  const crmPayload = {
    nome,
    empresa: sanitizeText(body.empresa, MAX_LEN.empresa),
    segmento: sanitizeText(body.segmento, MAX_LEN.segmento),
    telefone: phoneDigits,
    email,
    solucao_interesse: servico,
    necessidade_principal: sanitizeText(body.mensagem, MAX_LEN.mensagem),
    origem_lead: sanitizeText(body.origem_lead, MAX_LEN.origem_lead) || "site",
    campanha_origem: sanitizeText(body.campanha_origem, MAX_LEN.campanha_origem),
    pagina_origem: sanitizeText(body.pagina_origem, MAX_LEN.pagina_origem),
    data_horario: new Date().toISOString(),
    idempotency_key: idempotencyKey
  };

  try {
    const response = await fetch(crmApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${crmApiToken}`,
        "X-Idempotency-Key": idempotencyKey
      },
      body: JSON.stringify(crmPayload)
    });

    if (!response.ok) {
      // Log técnico sem dados pessoais
      console.error("CRM_UPSTREAM_ERROR", {
        status: response.status,
        idempotencyKeyPrefix: idempotencyKey.slice(0, 12)
      });
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ ok: false, error: "CRM_UPSTREAM_REJECTED" })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        channel: "butterfly-crm-ai",
        reference: idempotencyKey.slice(0, 12)
      })
    };
  } catch (err) {
    console.error("CRM_NETWORK_FAILURE", {
      code: err && err.code ? err.code : "UNKNOWN",
      idempotencyKeyPrefix: idempotencyKey.slice(0, 12)
    });
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({ ok: false, error: "CRM_CONNECTION_FAILED" })
    };
  }
};
