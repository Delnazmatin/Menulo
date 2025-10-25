export const CategoryButton = ({ text, onClick }) => {
  return (
    <>
      <button className="categoryButton" onClick={onClick}>
        {text}
      </button>
    </>
  );
};
