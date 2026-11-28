const fs = require("fs/promises")

async function addHours(name){
    let total = 0;
    const files = await fs.readdir("data/xmans/missionLogs/2026")
    
    files.forEach(async file => {
        let data = await fs.readFile(`data/xmans/missionLogs/2026/${file}`, "utf-8")
        data = data.split("\r\n");
        for(let i = 0; i < data.length; i+= 1){
            let line = data[i];
            if(line.slice(0,line.indexOf(",")) === name){
                let thing = data[i].split(",");
                console.log(thing)
                total += Number.parseInt(thing[2]);
                console.log(`current total: ${total}`)
            }
        }
    })
    return total;
}

addHours("Charles").then(value => {
    console.log(value)
})