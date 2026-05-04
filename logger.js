const axios = require('axios');

const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyaHl0aG0uMjYzNTNAZ2duaW5kaWEuZHJvbmFjaGFyeWEuaW5mbyIsImV4cCI6MTc3Nzg3NDE3NiwiaWF0IjoxNzc3ODczMjc2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZTY3MzA2OWQtZjQ5Ny00YWM2LThkN2ItMGQ4Zjg3MTYwZWYzIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicmh5dGhtIG1pc2hyYSIsInN1YiI6ImM0ODE1ZWJmLTQ4NDEtNDk0NS1iZWNiLWE2NGQ0Njc0MWI0MiJ9LCJlbWFpbCI6InJoeXRobS4yNjM1M0BnZ25pbmRpYS5kcm9uYWNoYXJ5YS5pbmZvIiwibmFtZSI6InJoeXRobSBtaXNocmEiLCJyb2xsTm8iOiIyNjM1MyIsImFjY2Vzc0NvZGUiOiJ1a3NkV1QiLCJjbGllbnRJRCI6ImM0ODE1ZWJmLTQ4NDEtNDk0NS1iZWNiLWE2NGQ0Njc0MWI0MiIsImNsaWVudFNlY3JldCI6Ilh3Q1ZmYlVoV1lTYm5TUHcifQ.SM08itsjCDPXLCLIydmIdhPbvyJNaoCMeBuTlvhk3_4"; 

const Log = async (stack, level, pkg, msg) => {
    const logData = {
        stack: stack,   
        level: level,    
        package: pkg,    
        message: msg
    };

    try {
        await axios.post('http://20.207.122.201/evaluation-service/logs', logData, {
            headers: {
                'Authorization': `Bearer ${AUTH_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });
    } catch (err) {
        
    }
};

module.exports = Log;