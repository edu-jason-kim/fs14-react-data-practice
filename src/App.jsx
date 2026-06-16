import { useState, useEffect, useCallback } from "react";
import ReviewList from "./components/ReviewList";
import axios from "./utils/axios";
import ReviewForm from "./components/ReviewForm";

function App() {
  const [items, setItems] = useState([]);

  const handleLoad = useCallback(async () => {
    const response = await axios.get("/film-reviews");
    const { reviews } = response.data;
    setItems(reviews);
  }, []);

  useEffect(() => {
    handleLoad();
  }, [handleLoad]);

  const createReview = async (formData) => {
    const response = await axios.post("/film-reviews", formData);
    const { review } = response.data;
    setItems((prevItems) => [review, ...prevItems]);
  };

  return (
    <main>
      <ReviewForm handleSubmit={createReview} />
      <ReviewList items={items} />
    </main>
  );
}

export default App;
