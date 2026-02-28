// MOLECULE: FilterInput
"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";

interface FilterInputProps {
    value: number;
    onChange: (val: number) => void;
}

export default function FilterInput({ value, onChange }: FilterInputProps) {
    const [draft, setDraft] = useState(String(value));

    const handleApply = () => {
        const parsed = Number(draft);
        if (!isNaN(parsed) && parsed >= 0) {
            onChange(parsed);
        }
    };

    return (
        <div className="flex items-end gap-2">
            <Input
                label="Min. Monthly Sales (₹)"

                type="number"
                min={0}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleApply()}
                placeholder="e.g. 100000"
                leftIcon={<Filter size={14} />}
                className="w-44"
                hint="Filter months below threshold"
            />
            <Button variant="primary" size="md" onClick={handleApply}>
                Apply
            </Button>
        </div>
    );
}
