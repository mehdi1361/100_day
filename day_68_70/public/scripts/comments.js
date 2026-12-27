const loadCommentsBtnElement = document.getElementById("load-comments-btn");
const commentsSectionElement = document.getElementById("comments");
const commentFormElement = document.querySelector("#comments-form form");
const titleFormElement = document.getElementById("title");
const textFormElement = document.getElementById("text");

function createCommentList(comments) {
    const commentList = document.createElement("ol");
    for (const comment of comments) {
        const commentItem = document.createElement("li");
        commentItem.innerHTML = `
            <article class="comment-item">
                <h2>${comment.title}</h2>
                <p>${comment.text}</p>
            </article>
        `;
        commentList.appendChild(commentItem);
    }
    return commentList;
}

async function getComments() {
    try {
        const postId = loadCommentsBtnElement.dataset.postid;
        const result = await fetch(`/posts/${postId}/comments`);

        if (!result.ok) {
            alert("can not fetch data from server");
            return;
        }
        const resultData = await result.json();

        if (resultData && resultData.length > 0) {
            console.log(resultData);
            commentsSectionElement.innerHTML = "";
            commentsSectionElement.append(createCommentList(resultData));
        } else {
            commentsSectionElement.firstElementChild.textContent =
                "we could not find any comments. Maybe add one?";
        }
    } catch (error) {
        console.log(error);
        alert("something wen't wrong!!!");
    }
}

async function addComment(event) {
    try {
        event.preventDefault();
        const postId = commentFormElement.dataset.postid;
        const title = titleFormElement.value;
        const text = textFormElement.value;

        const response = await fetch(`/posts/${postId}/comments`, {
            method: "POST",
            body: JSON.stringify({ title, text }),
            headers: {
                "Content-Type": "application/json"
            }
        });

        if (response.ok) {
            getComments();
        } else {
            alert("could'nt send any comments,please try again later");
        }

    } catch (error) {
        console.log(error);
        alert("something wen't wrong!!!");
    }
}


loadCommentsBtnElement.addEventListener("click", getComments);
commentFormElement.addEventListener("submit", addComment);