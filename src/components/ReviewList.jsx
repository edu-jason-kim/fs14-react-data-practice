function ReviewList({ items }) {
  // const filteredItems = items.filter((item) => item.rating > 3);
  const sortedItems = [...items].sort((a, b) => a.rating - b.rating);

  return (
    <ul>
      {sortedItems.map((item) => (
        <li key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.content}</p>
          <p>{item.rating}</p>
        </li>
      ))}
    </ul>
  );
}

export default ReviewList;
