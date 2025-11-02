"use client";
import React, { useEffect, useRef, useState } from "react";
export default function Sidebar({
  macro,
  setMacro,
  selectedCountries,
  setSelectedCountries,
  customer1,
  setCustomer1,
  customer2,
  setCustomer2,
  onBasicSearch,
  onAdvanceSearch,
}) {
  const [countries, setCountries] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const dropdownRef = useRef(null);
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name"
        );
        const json = await res.json();
        setCountries(json.map((c) => c.name.common).sort());
      } catch {
        setCountries([]);
      }
    };
    fetchCountries();
  }, []);
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-5 fixed inset-y-0">
      {" "}
      <h2 className="text-lg font-semibold pb-2 mb-4 border-b">
        {" "}
        Source Selector{" "}
      </h2>{" "}
      {/* Macro selector */}{" "}
      <div className="mb-5">
        {" "}
        <label className="block text-sm font-medium mb-1">
          {" "}
          Choose Source Macro:{" "}
        </label>{" "}
        <select
          value={macro}
          onChange={(e) => {
            setMacro(e.target.value);
            setSelectedCountries([]);
            setCustomer1("");
            setCustomer2("");
          }}
          className="w-full border rounded px-2 py-2 text-sm"
        >
          {" "}
          <option value="Country">Country</option>{" "}
          <option value="Customer">Customer Name</option>{" "}
          <option value="Project">Project Specific</option>{" "}
        </select>{" "}
      </div>{" "}
      {/* COUNTRY UI */}{" "}
      {macro === "Country" && (
        <div className="mb-6" ref={dropdownRef}>
          {" "}
          <label className="block text-sm font-medium mb-1">
            {" "}
            Select Country (max 2):{" "}
          </label>{" "}
          <div
            className="border rounded px-3 py-2 text-sm cursor-pointer relative"
            onClick={() => setDropdownOpen((p) => !p)}
          >
            {" "}
            {selectedCountries.length
              ? selectedCountries.join(", ")
              : "-- Select Country --"}{" "}
            <span className="float-right">{dropdownOpen ? "▲" : "▼"}</span>{" "}
          </div>{" "}
          {dropdownOpen && (
            <div className="absolute bg-white border mt-1 w-56 rounded shadow-lg max-h-56 overflow-y-auto z-10">
              {" "}
              <input
                type="text"
                placeholder="Search..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full border-b p-2 text-sm"
              />{" "}
              {countries
                .filter((c) =>
                  c.toLowerCase().includes(searchText.toLowerCase())
                )
                .map((c) => (
                  <label
                    key={c}
                    className="block px-3 py-1 text-sm hover:bg-gray-100 cursor-pointer"
                  >
                    {" "}
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={selectedCountries.includes(c)}
                      onChange={() => {
                        if (selectedCountries.includes(c)) {
                          setSelectedCountries(
                            selectedCountries.filter((x) => x !== c)
                          );
                        } else if (selectedCountries.length < 2) {
                          setSelectedCountries([...selectedCountries, c]);
                        } else {
                          alert("Max 2 countries allowed");
                        }
                      }}
                    />{" "}
                    {c}{" "}
                  </label>
                ))}{" "}
            </div>
          )}{" "}
        </div>
      )}{" "}
      {/* CUSTOMER UI */}{" "}
      {macro === "Customer" && (
        <div className="mb-6">
          {" "}
          <label className="block text-sm font-medium mb-1">
            {" "}
            Customer Name 1:{" "}
          </label>{" "}
          <input
            className="w-full border rounded px-2 py-2 text-sm mb-2"
            placeholder="e.g., Alliander"
            value={customer1}
            onChange={(e) => setCustomer1(e.target.value)}
          />{" "}
          <label className="block text-sm font-medium mb-1">
            {" "}
            Customer Name 2 (optional):{" "}
          </label>{" "}
          <input
            className="w-full border rounded px-2 py-2 text-sm"
            placeholder="e.g., Enel"
            value={customer2}
            onChange={(e) => setCustomer2(e.target.value)}
          />{" "}
        </div>
      )}{" "}
      {/* Search buttons */}{" "}
      <div className="mt-auto flex flex-col gap-2">
        {" "}
        <button
          onClick={onBasicSearch}
          className="bg-blue-600 text-white rounded py-2 font-semibold text-sm"
        >
          {" "}
          Basic Search{" "}
        </button>{" "}
        <button
          onClick={onAdvanceSearch}
          className="bg-gray-600 text-white rounded py-2 font-semibold text-sm"
        >
          {" "}
          Advance Search{" "}
        </button>{" "}
      </div>{" "}
    </aside>
  );
}
