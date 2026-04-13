const oct1 = document.getElementById("oct-1")
const oct2 = document.getElementById("oct-2")
const oct3 = document.getElementById("oct-3")
const oct4 = document.getElementById("oct-4")
const cidr = document.getElementById("cidr")
const result = document.getElementById("result");
const submit = document.getElementById("submit")

function valInput(input) {
    return input.value.trim();
}

function isValidOctet(num) {
    return num >= 0 && num <= 255;
}

// CIDR → Subnet Mask
function cidrToMask(cidr) {
    let mask = [];
    for (let i = 0; i < 4; i++) {
        let n = Math.min(cidr, 8);
        mask.push(256 - Math.pow(2, 8 - n));
        cidr -= n;
    }
    return mask;
}

// IP → Integer
function ipToInt(ip) {
    return ((ip[0] << 24) >>> 0) +
           ((ip[1] << 16) >>> 0) +
           ((ip[2] << 8) >>> 0) +
           (ip[3] >>> 0);
}

// Integer → IP
function intToIp(int) {
    return [
        (int >>> 24) & 255,
        (int >>> 16) & 255,
        (int >>> 8) & 255,
        int & 255
    ];
}

submit.addEventListener("click", () => {
document.getElementById("emptyText").style.display = "none";

    const o1 = Number(valInput(oct1));
    const o2 = Number(valInput(oct2));
    const o3 = Number(valInput(oct3));
    const o4 = Number(valInput(oct4));
    const cidrVal = Number(valInput(cidr));

    // Validation
    if (!isValidOctet(o1) || !isValidOctet(o2) || !isValidOctet(o3) || !isValidOctet(o4)) {
        alert("Invalid IP");
        return;
    }

    if (cidrVal < 0 || cidrVal > 32) {
        alert("Invalid CIDR");
        return;
    }

    const ip = [o1, o2, o3, o4];
    const mask = cidrToMask(cidrVal);

    const ipInt = ipToInt(ip);
    const maskInt = ipToInt(mask);

    const networkInt = ipInt & maskInt;
    const broadcastInt = networkInt | (~maskInt >>> 0);

    let firstHostInt = networkInt + 1;
    let lastHostInt = broadcastInt - 1;

    // Edge cases
    if (cidrVal === 31) {
        firstHostInt = networkInt;
        lastHostInt = broadcastInt;
    }
    if (cidrVal === 32) {
        firstHostInt = networkInt;
        lastHostInt = networkInt;
    }

    const network = intToIp(networkInt);
    const broadcast = intToIp(broadcastInt);
    const firstHost = intToIp(firstHostInt);
    const lastHost = intToIp(lastHostInt);

    // Clear previous result
    result.innerHTML = "";

    // Insert new row
    result.innerHTML = `
        <tr>
            <td>${network.join(".")}</td>
            <td>${firstHost.join(".")}</td>
            <td>${lastHost.join(".")}</td>
            <td>${broadcast.join(".")}</td>
            <td>${mask.join(".")}</td>
        </tr>
    `;
});