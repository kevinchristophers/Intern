import { useState, useEffect } from "react";

function CallApi() {
  const [title, setTitle] = useState("");
  const [userId, setUserId] = useState("");
  const [body, setBody] = useState("");
  const [result, setResult] = useState(null);
  const [shouldCall, setShouldCall] = useState(false);

  useEffect(() => {
    if (!shouldCall) return;

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({
        title: title,
        body: body,
        userId: userId,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => {
        console.log(json);
        setResult(json);
        setShouldCall(false);
      });
  }, [shouldCall, title, body, userId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShouldCall(true);
  };

  return (
    <div>
      <h2>Create Post - CallApi</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
            required
          />
        </div>
        <br />

        <div>
          <label>UserId: </label>
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter userId"
            required
          />
        </div>
        <br />

        <div>
          <label>Body: </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Enter body"
            required
          />
        </div>
        <br />

        <button type="submit">Create</button>
      </form>

      {result && (
        <div>
          <h3>Response:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default CallApi;