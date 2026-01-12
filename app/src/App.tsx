import { useState } from "react";
import type { FAQ } from "./data/faq";
import { faq_list } from "./data/faq";
import { ListFaq } from "./components/FAQList";

import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const [searchText, setSearchText] = useState("");

  const filteredFaqs: FAQ[] = faq_list.filter((faq) => {
    const matchCategory =
      selectedCategory === "すべて" ||
      faq.category === selectedCategory;

const keyword = searchText.toLowerCase();

const matchText =
  faq.question.toLowerCase().includes(keyword) ||
  faq.answer.toLowerCase().includes(keyword);

    return matchCategory && matchText;
  });

  const categories = [
    "すべて",
    ...Array.from(new Set(faq_list.map((faq) => faq.category))),
  ];

  return (
    <div>
      <h1>FAQ</h1>

      {/* 検索窓 */}
      検索キーワード：
      <input
        className="search-input"
        type="text"
        placeholder="キーワードで検索"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <label className="category-label">
      {/* カテゴリ選択 */}
        カテゴリを選んでください： 
        <select
          className="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      {/* FAQ一覧 */}
      <ListFaq faqs={filteredFaqs} />
    </div>
  );
}

export default App;
