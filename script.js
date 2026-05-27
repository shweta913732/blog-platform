async function loadPosts() {

    const res = await fetch("/api/posts");

    const posts = await res.json();

    const container = document.getElementById("posts");

    container.innerHTML = "";

    posts.forEach(post => {

        container.innerHTML += `
            <div class="post">
                <h2>${post.title}</h2>
                <p>${post.content}</p>
                <small>By ${post.author}</small>

                <br><br>

                <input id="comment-${post._id}"
                placeholder="Write comment">

                <button onclick="addComment('${post._id}')">
                    Comment
                </button>

                <button onclick="deletePost('${post._id}')">
                    Delete
                </button>

                <div id="comments-${post._id}"></div>
            </div>
        `;

        loadComments(post._id);
    });
}

async function createPost() {

    const title = document.getElementById("title").value;

    const content = document.getElementById("content").value;

    await fetch("/api/posts", {
        method: "POST",
        headers: {
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            title,
            content,
            author:"Admin"
        })
    });

    loadPosts();
}

async function deletePost(id){

    await fetch(`/api/posts/${id}`, {
        method:"DELETE"
    });

    loadPosts();
}

async function addComment(postId){

    const comment = document.getElementById(
        `comment-${postId}`
    ).value;

    await fetch("/api/comments", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            postId,
            username:"User",
            comment
        })
    });

    loadPosts();
}

async function loadComments(postId){

    const res = await fetch(
        `/api/comments/${postId}`
    );

    const comments = await res.json();

    const container = document.getElementById(
        `comments-${postId}`
    );

    comments.forEach(c => {

        container.innerHTML += `
            <p><b>${c.username}:</b> ${c.comment}</p>
        `;
    });
}

loadPosts();