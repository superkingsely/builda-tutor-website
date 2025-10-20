import { Input } from '@heroui/react'
import { Search } from 'lucide-react'
import React from 'react'

const SearchInput = () => {
  return (
    <div className="relative">
      <Input placeholder="Search"
        startContent={
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />

        }
        classNames={{
          inputWrapper: [
            "border border-gray-300 rounded-lg text-sm py-2.5 lg:py-3.5 shadow-sm flex-1",
            "focus-within:border-black data-[hover=true]:border-black",
            "data-[disabled=true]:bg-gray-100 data-[disabled=true]:border-gray-300 data-[disabled=true]:opacity-50 data-[disabled=true]:cursor-not-allowed",
          ],
          input: [
            "outline-none border-none focus:ring-0 pl-6",
            "data-[disabled=true]:text-gray-400 data-[disabled=true]:placeholder-gray-300",
          ],
        }}
      />
    </div>
  )
}

export default SearchInput
