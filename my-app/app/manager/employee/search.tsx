"use client";

import { useRouter } from "next/navigation";
import { KeyboardEvent, useState } from "react";

type Props = {
    url: string;
    search: string;
};

const Search = ({ url, search }: Props) => {
    const [keyword, setKeyword] = useState<string>(search);
    const router = useRouter();

    const doSearch = () => {
        router.push(`${url}?search=${encodeURIComponent(keyword.trim())}`);
    };

    const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            doSearch();
        }
    };

    return (
        <div className="flex items-center gap-2">
            <input
                type="text"
                id="keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={handleSearch}
                className="text-sm w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-600 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200"
                placeholder="🔍 Search user..."
            />
            <button
                onClick={doSearch}
                className="px-3 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md"
            >
                Search
            </button>
        </div>
    );
};

export default Search;
