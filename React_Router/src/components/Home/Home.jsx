import React from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex justify-between bg-red-500 p-5 text-white">
      <h1>Left</h1>
      <h1>Right</h1>
    </div>
  );
}