const jwt = require('jsonwebtoken');
const fs = require('fs');

// Cargar la clave privada
const privateKey = fs.readFileSync('private.key');

// Crear el payload del JWT
const payload = {
  "consumer-identifier": "SwTA4NfgNVoKXITx7Or2nrbVcs9dkJEavEs",  // El identificador que registraste en Kong
  sub: "user123",     // Identificador del usuario
  roles: ["user"],    // Roles del usuario
  exp: Math.floor(Date.now() / 1000) + (60 * 60), // Expira en 1 hora
};

// Firmar el JWT
const token = jwt.sign(payload, privateKey, { algorithm: 'RS256' });

console.log("JWT generado:", {token});

eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lci1pZGVudGlmaWVyIjoiU3dUQTROZmdOVm9LWElUeDdPcjJucmJWY3M5ZGtKRWF2RXMiLCJzdWIiOiJ1c2VyMTIzIiwicm9sZXMiOlsidXNlciJdLCJleHAiOjE3MzQwMzEwNTcsImlhdCI6MTczNDAyNzQ1N30.ueI27Vlf-uAH6-axoEkQC5rUdOdIfdaoxYKyklqTRd7SNGFW4mFMIK5MpRshSxqihYM1zxp-SKxdvBFWVpTWs0bhkRJdCu8BYGDleDqpzFhRyukvcT6V7dpgwmaEzhLmBRib8geFyEkITlm93_ZktB43w1LF5ELYex5a10PA1ditOfyiXYARTxSdNANEpEtw7jug4aa3nufnErEax06dJQtxXukg4VIwjW0rVDFHH_7aAQkt1BjPqpeR2VoZ3Ctr18x780r6VzfqZhybo6U5IAfzYcDk7U-g3cPn0CNqy0jkk2y0VLhAxE7ugqyH_O2KRONaFsopIJXPjDbOlkI6tQ