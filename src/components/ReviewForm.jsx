import { useLocale } from "../contexts/LocaleContext";

function ReviewForm({ handleSubmit }) {
  const locale = useLocale();
  console.log(locale);

  return (
    <form action={handleSubmit}>
      <input name="imgFile" type="file" />
      <input name="title" type="text" placeholder="타이틀 입력" />
      <input name="content" type="text" placeholder="내용 입력" />
      <select name="rating">
        <option value={1}>⭐</option>
        <option value={2}>⭐⭐</option>
        <option value={3}>⭐⭐⭐</option>
        <option value={4}>⭐⭐⭐⭐</option>
        <option value={5}>⭐⭐⭐⭐⭐</option>
      </select>
      <button>제출하기</button>
    </form>
  );
}

export default ReviewForm;
