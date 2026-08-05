const { CruisewatchAdapter } = require('./providers/CruisewatchAdapter');
const { OdysseusAdapter } = require('./providers/OdysseusAdapter');
const { ICruiseProvider } = require('./interfaces/ICruiseProvider');
const IFlightProvider = require('./interfaces/IFlightProvider');
const CatalogueFlightAdapter = require('./providers/CatalogueFlightAdapter');

function createCruisewatchAdapter(apiKey, baseUrl = 'https://api.cruisewatch.com/v2') {
  return new CruisewatchAdapter(apiKey, baseUrl);
}

function createOdysseusAdapter(apiKey, baseUrl = 'https://api.odysseus-solutions.com/v3') {
  return new OdysseusAdapter(apiKey, baseUrl);
}

function createCatalogueFlightAdapter() {
  return new CatalogueFlightAdapter();
}

function createAllProviders(cruisewatchApiKey, odysseusApiKey, options = {}) {
  return [
    createCruisewatchAdapter(cruisewatchApiKey, options.cruisewatchBaseUrl),
    createOdysseusAdapter(odysseusApiKey, options.odysseusBaseUrl),
  ];
}

module.exports = {
  ICruiseProvider,
  IFlightProvider,
  CruisewatchAdapter,
  OdysseusAdapter,
  CatalogueFlightAdapter,
  createCruisewatchAdapter,
  createOdysseusAdapter,
  createCatalogueFlightAdapter,
  createAllProviders,
};
