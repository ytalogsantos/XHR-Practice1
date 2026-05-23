const request = (obj) => {
    const xhr = new XMLHttpRequest();
    xhr.open(obj.method, obj.url, true);
    xhr.onload = () => {
        if (xhr.status === 200) {
            obj.success(xhr.responseText);
            return;
        }
        obj.error(xhr.statusText);
    }
    xhr.send();
};

const requestObj = {
    method: 'GET',
    url: 'localhost:4000/servicos',
    success(responseText) {
        alert("Request accepted.");
        console.log(responseText);
    },
    error(statusText) {
        console.error(statusText);
    }
};

const requestButton = document.getElementById('request-button');
const outputArea = document.getElementById(`output-area`);

requestButton.onclick = () => {
    alert("Processing request...");
    const response = request(requestObj);
    if (response) {
        outputArea.innerText = response;
        return;
    }
    outputArea.innerHTML = "aaaaaaaaaaaaaaaaaaaaaaaaa";
}


