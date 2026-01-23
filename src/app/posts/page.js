import Link from "next/link";

// export default async function PostListPage({ searchParams }) {
async function PostListPage({ searchParams }) {
    const query = await searchParams;
    console.log("searchParams", query);

    //todo: query db here, get posts
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();

    // reverse the posts array if the sort parameter is set to descending
    if (query.sort === "desc") {
        posts.reverse();
    }

    return (
        <div>
            <h1>Blog</h1>
            <h2>Post List</h2>
            <Link href="/">Home Page</Link>
            <Link href="/posts?sort=asc">Sort ascending</Link> -&nbsp;
            <Link href="/posts?sort=desc">Sort descending</Link>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <a href={`/posts/${post.id}`}>{post.title}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default PostListPage