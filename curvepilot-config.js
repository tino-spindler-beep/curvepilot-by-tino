/* Public browser configuration. Only publish a Google key restricted to the approved website and APIs.
 * Never put private credentials or a TomTom secret here.
 * tomTomProxyUrl: HTTPS endpoint, authenticated/rate-limited server side, accepts bbox,
 * returns TomTom incidentDetails JSON. Empty values preserve local development access.
 */
window.CurvePilotConfig = Object.freeze({googleBrowserKey:"",tomTomProxyUrl:""});
