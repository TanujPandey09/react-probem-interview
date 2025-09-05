import React, { useState, useEffect } from 'react';
import './style.css';

export default function App() {
  const [products, setProducts] = useState();
  const [currentpage, setCurrentPage] = useState();

  const fetchData = async () => {
    const res = await fetch('https://dummyjson.com/products');
    const data = await res.json();
    setProducts(data.products);
    console.log(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const PAGE_SIZE = 5;

  const totalProducts = products?.length;
  const noOofPages = Math.ceil(totalProducts / PAGE_SIZE);

  const startPage = currentpage * PAGE_SIZE;
  const endPage = startPage + PAGE_SIZE;

  const handlePage = (n) => {
    setCurrentPage(n);
  };
  return (
    <div>
      {products?.length > 0 ? (
        <>
          <h1>{products.length} product(s) found</h1>
          <table border="1">
            <thead>
              <tr>
                <th>Title</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(startPage, endPage).map((item, index) => (
                <tr key={index}>
                  <td>{item.title}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p>
            {...Array(noOofPages)
              .keys()
              .map((n) => (
                <span class="pageno" onClick={() => handlePage(n)}>
                  {n}
                </span>
              ))}
          </p>
        </>
      ) : (
        <h1>No products found</h1>
      )}
    </div>
  );
}
