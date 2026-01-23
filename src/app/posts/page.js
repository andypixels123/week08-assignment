import { db } from "@/utils/dbConn";
import Link from "next/link";

// export default async function PostListPage({ searchParams }) {
async function PostListPage({ searchParams }) {
    const query = await searchParams;
    // console.log("searchParams", query);

    //todo: query db here, get posts
    // const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    // const posts = await response.json();


    // todo: render comments from database
    //query our database and wrangle data
    // todo: select only what is needed, not everything!
    const { rows } = await db.query(`SELECT * FROM blogpost`);
    // console.log(rows);

    // const dbquery = await db.query(`SELECT * FROM blogpost`);
    // const data = dbquery.rows;

    // reverse the posts array if the sort parameter is set to descending
    if (query.sort === "desc") {
        rows.reverse();
    }

    return (
        <div>
            <h1>Blog</h1>
            <h2>Post List</h2>
            <Link href="/">Home Page</Link>
            <Link href="/posts?sort=asc">Sort ascending</Link> -&nbsp;
            <Link href="/posts?sort=desc">Sort descending</Link>

            {rows.map((row) => (
                <li key={row.id}>
                    <a href={`/posts/${row.id}`}>{row.title}</a>
                </li>
            ))}
        </div>
    );
}

export default PostListPage