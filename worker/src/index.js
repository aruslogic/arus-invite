// Deliberately not a production API. Implement endpoint contracts in a later phase.
export default {
  async fetch() {
    return new Response(JSON.stringify({
      service: 'Arus Invite API',
      status: 'scaffold-only',
      message: 'API routes are not enabled in this MVP.'
    }), {
      status: 501,
      headers: { 'content-type': 'application/json; charset=utf-8' }
    });
  }
};
