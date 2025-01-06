const jwt = require('jsonwebtoken');


exports.validateJWT = async (event) => {
    try {
        const token = event.authorizationToken.replace('Bearer ', '');
    
        const decoded = jwt.verify(token, process.env.PUBLIC_KEY, {
            algorithms: ['RS256'], 
        });

        const claims = {
            userId: decoded.userId,
        };

        return generatePolicy('user', 'Allow', event.methodArn, claims);
    } catch (err) {
        console.error('Token inválido:', err.message);
        throw new Error('Unauthorized');
    }
};

const generatePolicy = (principalId, effect, resource, claims) => {
    const authResponse = {
        principalId,
        policyDocument: {
            Version: '2012-10-17',
            Statement: [
                {
                    Action: 'execute-api:Invoke',
                    Effect: effect,
                    Resource: resource,
                },
            ],
        },
        context: claims, 
    };
    return authResponse;
};
