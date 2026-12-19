class Job {
    constructor(jobTitle, place, salary) {
        this.jobTitle = jobTitle;
        this.place = place;
        this.salary = salary;
    }
    describe() {    
        console.log(`I'am a ${this.jobTitle} and I work in ${this.place} and my salary is ${this.salary}`);
    }
}

const developer = new Job("Developer", "Google", 100000);
console.log(developer);
developer.describe();


//for (const key in developer) {
    //console.log(key);
    // console.log(developer[key]);
//}

// for (const key of Object.keys(developer)) {
//     console.log(key);
//     console.log(developer[key]);
// }

// for (const [key, value] of Object.entries(developer)) {
//     console.log(key, value);
// }

const cook = new Job("Cook", "Restaurant", 30000);
cook.describe();