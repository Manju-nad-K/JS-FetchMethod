
// function order(orderId) {

//     return new Promise((resolve, reject) => {
//         console.log("Ordered with id " + orderId);



//         resolve()
//     })
// }

// function delivery(orderId) {

//     return new Promise((resolve, reject) => {
//         console.log("delivered with id " + orderId);

//         resolve()
//     })
// }


// order(1234).then(() => { delivery(1234) }).then(() => console.log("succ"))


function order(name) {

    return new Promise((resolve, reject) => {

        console.log(name + "  You Are Order Coffee Ordered");

        setTimeout(() => {

            let chance = Math.random();

            if (chance > .2) {
                reject(name + " Your Food IS Getting late")
            } else {
                resolve(name + " Your Food Is Ready")
            }

        }, 1000)


    });
}

order("manoj").then((res) => console.log(res)
).catch((rej) => console.log(rej)
)



