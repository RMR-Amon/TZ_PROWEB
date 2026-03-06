import axios from "axios";
import { useEffect, useState } from "react";

interface IProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

const App = () => {
  const [data, setData] = useState<IProduct[]>([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);
  const [basket, setBasket] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setData(res.data.products);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredProduct = data.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const addBasket = () => {
    if (selectedProduct) {
      if (!basket.includes(selectedProduct.title)) {
        setBasket([...basket, selectedProduct.title]);
      }
    }
    setModal(false);
  };

  return (
    <main className="main">
      <div className="container">
        <div className="main__box">
          <h1 className="main__title">Тестовое задание PROWEB</h1>

          <input
            type="text"
            className="main__search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
          />

          <div className="main__products">
            {loading ? (
              <h2 className="loading">Loading...</h2>
            ) : (
              filteredProduct.map((product) => (
                <div
                  className="product__card"
                  key={product.id}
                  onClick={() => {
                    setSelectedProduct(product);
                    setModal(true);
                  }}
                >
                  <img
                    src={product.thumbnail}
                    alt="product"
                    className="product__img"
                  />
                  <h2 className="product__title">{product.title}</h2>
                  <p className="product__desc">{product.description}</p>
                  <p className="product__price">{product.price}$</p>
                </div>
              ))
            )}
          </div>
          {
            basket.length ? (
              <div className="basket">
                <h2 className="basket__tittle">Basket:</h2>
                <div className="basket__box">
                  {basket.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>

            ) : ""}
        </div>
      </div>

      {modal && (
        <div className="modal">
          <div className="modal__box">
            <h2 className="modal__title">Add to basket?</h2>
            <div className="modal__btns">

              <button className="modal__yesBtn" onClick={addBasket}>Yes</button>
              <button className="modal__noBtn" onClick={() => setModal(false)}>No</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default App;