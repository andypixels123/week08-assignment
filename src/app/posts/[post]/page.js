import Form from "@/components/Form";
import Link from "next/link";
// /app/posts/[post]/page.js
async function PostPage({ params }) {

    const slug = await params;
    // console.log(slug);

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${slug.post}` // include the params.id value from the URL
    );
    const post = await response.json(); // parse the response as JSON
    console.log(post);

    return (
        <div>
            <Link href="/">Home Page</Link>
            <Link href="/posts">Blog</Link>
            <h1>Post {post.id}</h1>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <Form />
        </div>
    );
}

export default PostPage