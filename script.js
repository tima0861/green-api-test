function getCredentials() {
    return {
        idInstance: document.getElementById('idInstance').value,
        apiToken: document.getElementById('apiToken').value
    };
}

function showResponse(data) {
    document.getElementById('response').value =
        JSON.stringify(data, null, 2);
}

async function getSettings() {

    const { idInstance, apiToken } = getCredentials();

    try {

        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/getSettings/${apiToken}`
        );

        const data = await response.json();

        showResponse(data);

    } catch (error) {
        showResponse(error);
    }
}

async function getStateInstance() {

    const { idInstance, apiToken } = getCredentials();

    try {

        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/getStateInstance/${apiToken}`
        );

        const data = await response.json();

        showResponse(data);

    } catch (error) {
        showResponse(error);
    }
}

async function sendMessage() {

    const { idInstance, apiToken } = getCredentials();

    const phone = document.getElementById('phoneNumber').value;

    const message = document.getElementById('messageText').value;

    try {

        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/sendMessage/${apiToken}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    chatId: `${phone}@c.us`,
                    message: message
                })
            }
        );

        const data = await response.json();

        showResponse(data);

    } catch (error) {
        showResponse(error);
    }
}

async function sendFileByUrl() {

    const { idInstance, apiToken } = getCredentials();

    const phone = document.getElementById('filePhone').value;

    const fileUrl = document.getElementById('fileUrl').value;

    try {

        const response = await fetch(
            `https://api.green-api.com/waInstance${idInstance}/sendFileByUrl/${apiToken}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    chatId: `${phone}@c.us`,
                    urlFile: fileUrl,
                    fileName: 'file'
                })
            }
        );

        const data = await response.json();

        showResponse(data);

    } catch (error) {
        showResponse(error);
    }
}