const request = (obj) => {
    const xhr = new XMLHttpRequest();
    xhr.open(obj.method, obj.url, true);
    xhr.onload = () => {
        if (xhr.status === 200) {
           obj.success(xhr.responseText);
           return;
        }
        obj.error(xhr.statusText);
        return;
    }
    xhr.send();
};

const requestObj = {
    method: 'GET',
    url: 'http://127.0.0.1:5500/html/greetings.html',
    success(response) {
        alert("Request accepted.");
        loadResult(response);
    },
    error(status) {
        console.error(status);
    }
};

const requestButton = document.getElementById('request-button');
const outputArea = document.getElementById('output-area');

requestButton.onclick = () => {
    alert("Processing request...");
    request(requestObj);
    outputArea.innerHTML = "aaaaaaaaaaaaaaaaaaaaaaaaa";
}

function loadResult(response) {
    alert("Response received.");
    const parser = new DOMParser();
    const doc = parser.parseFromString(response, 'text/html')
    const greetingsList = doc.querySelectorAll('#greetings-list li');
    const greetings = Array.from(greetingsList).map(li => li.textContent);
    outputArea.innerText = greetings[rand(0, (greetings.length))];
}

function rand(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}
