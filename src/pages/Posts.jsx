import { useLoaderData, useNavigation, Form } from "react-router";

export async function loader() {
  try {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/pots?_limit=10"
    );
    if (!res.ok) throw new Response("Failed to fetch posts", { status: 400 });
    return res.json();
  } catch (error) {
    throw new Response(`Failed :( MESSAGE: ${error.message}`, {
      status: error.status,
    });
  }
}

export async function action({ request }) {
  const formData = await request.formData();

  const newPost = {
    title: formData.get("title"),
    body: formData.get("body"),
    userId: 1,
  };

  await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newPost),
  });

  return null;
}

export default function Posts() {
  const posts = useLoaderData();
  console.log(posts);

  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{ background: "#f4f4f4", padding: "15px", marginBottom: "20px" }}
      >
        <h3>Create a post</h3>
        <Form method="post">
          <div style={{ marginBottom: "10px" }}>
            <input
              name="title"
              placeholder="Title"
              required
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <textarea
              name="body"
              placeholder="What's on your mind?"
              required
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Publishing..." : "Post Update"}
          </button>
        </Form>
      </div>

      <ul style={{ listStyle: "none" }}>
        {posts.map((post) => (
          <li
            key={post.id}
            style={{ borderBottom: "1px solid #ddd", marginBottom: "10px" }}
          >
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
