const axios = require('axios');
const Log = require('./logger'); 

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyaHl0aG0uMjYzNTNAZ2duaW5kaWEuZHJvbmFjaGFyeWEuaW5mbyIsImV4cCI6MTc3Nzg3NDE3NiwiaWF0IjoxNzc3ODczMjc2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZTY3MzA2OWQtZjQ5Ny00YWM2LThkN2ItMGQ4Zjg3MTYwZWYzIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicmh5dGhtIG1pc2hyYSIsInN1YiI6ImM0ODE1ZWJmLTQ4NDEtNDk0NS1iZWNiLWE2NGQ0Njc0MWI0MiJ9LCJlbWFpbCI6InJoeXRobS4yNjM1M0BnZ25pbmRpYS5kcm9uYWNoYXJ5YS5pbmZvIiwibmFtZSI6InJoeXRobSBtaXNocmEiLCJyb2xsTm8iOiIyNjM1MyIsImFjY2Vzc0NvZGUiOiJ1a3NkV1QiLCJjbGllbnRJRCI6ImM0ODE1ZWJmLTQ4NDEtNDk0NS1iZWNiLWE2NGQ0Njc0MWI0MiIsImNsaWVudFNlY3JldCI6Ilh3Q1ZmYlVoV1lTYm5TUHcifQ.SM08itsjCDPXLCLIydmIdhPbvyJNaoCMeBuTlvhk3_4";

const weights = { "Placement": 3, "Result": 2, "Event": 1 };

async function getPriorityNotifications() {
    console.log("1. Request started"); 
    try {
        const response = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
            headers: { 'Authorization': `Bearer ${TOKEN}` },
            timeout: 10000 
        });

        console.log("2. Data mil gaya!"); 
        let list = response.data.notifications;

        list.sort((a, b) => {
            if (weights[b.Type] !== weights[a.Type]) {
                return weights[b.Type] - weights[a.Type];
            }
            return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        console.log("--- TOP 10 NOTIFICATIONS ---");
        console.table(list.slice(0, 10));

        await Log("frontend", "info", "api", "Sorted successfully");

    } catch (err) {
        console.log("Network Error: Notification API is unreachable.:"); 
        console.error(err.message);
        if (err.response) console.log("Server Status:", err.response.status);
    }
}

getPriorityNotifications();