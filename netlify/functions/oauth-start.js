// Legacy Netlify test endpoint retired. No authentication, orders, payments or notifications are processed here.
exports.handler = async function () {
  return {
    statusCode: 410,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    },
    body: JSON.stringify({
      success: false,
      code: "LEGACY_ENDPOINT_RETIRED",
      message: "原支付测试接口已停用，请前往为准企服正式平台。",
      service_url: "https://pay.wzconsult.cn/services"
    })
  };
};
