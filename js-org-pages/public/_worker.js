// Serves mdocui.js.org from the mdocui Worker. JS.org does not allow redirects.
export default { fetch: (request, env) => env.SITE.fetch(request) }
