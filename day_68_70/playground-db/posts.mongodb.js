use("blog");

const author = db.authors.findOne({
    email: "mhd.mosavi@gmail.com"
});

if (!author) {
    throw new Error("Author not found!");
}

const posts = [
    {
        title: "mehdi test1",
        summary: "mehdi summary",
        content: "لورم ایپسوم متن ساختگی ...",
        date: new Date("2026-12-26T05:59:16.261Z")
    },
    {
        title: "mehdi test2",
        summary: "mehdi summary 2",
        content: "محتوای پست دوم",
        date: new Date()
    },
    {
        title: "mehdi test3",
        summary: "mehdi summary 3",
        content: "محتوای پست سوم",
        date: new Date()
    }
];

// اضافه کردن author به تمام پست‌ها
const documents = posts.map(post => ({
    ...post,
    author: {
        _id: author._id,
        name: author.name,
        email: author.email
    }
}));

db.posts.insertMany(documents);