import React from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      <h1>GitHub Profile</h1>

      <img
        src={data.avatar_url}
        alt="GitHub Profile"
        width={250}
        className="mx-auto rounded-full my-5"
      />

      <h2>{data.name}</h2>

      <p>Username: {data.login}</p>

      <p>Followers: {data.followers}</p>

      <p>Following: {data.following}</p>

      <p>Public Repositories: {data.public_repos}</p>
    </div>
  );
}

export default Github;

export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/diliprahul");
  return response.json();
};
