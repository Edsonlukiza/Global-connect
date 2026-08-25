export type Agent = {
    id: number;
    name: string;
    country: string;
    city: string;
    category: string;
    service: string;
    interest: string;
    languages: string[];
    rating: number;
    reviews: number;
    image: string;
    status: "online" | "offline";
    bio: string;
};

export const agents: Agent[] = [
    {
        id: 1,
        name: "Li Wei",
        country: "China",
        city: "Guangzhou",
        category: "Business & Markets",
        service: "International Markets",
        interest: "Clothing",
        languages: ["Chinese", "English"],
        rating: 4.9,
        reviews: 128,
        image: "https://i.pravatar.cc/300?img=12",
        status: "online",
        bio: "I help international buyers find trusted clothing suppliers and wholesale markets in Guangzhou.",
    },
    {
        id: 2,
        name: "Amina Hassan",
        country: "Tanzania",
        city: "Zanzibar",
        category: "Tourism & Travel",
        service: "Tourism",
        interest: "Beaches",
        languages: ["Swahili", "English"],
        rating: 4.8,
        reviews: 94,
        image: "https://i.pravatar.cc/300?img=47",
        status: "online",
        bio: "I help visitors discover beautiful beaches, hotels and local experiences.",
    },
    {
        id: 3,
        name: "Mehmet Kaya",
        country: "Turkey",
        city: "Istanbul",
        category: "Business & Markets",
        service: "International Markets",
        interest: "Textiles",
        languages: ["Turkish", "English"],
        rating: 4.7,
        reviews: 76,
        image: "https://i.pravatar.cc/300?img=11",
        status: "online",
        bio: "I help international buyers explore textile and wholesale markets in Istanbul.",
    },
    {
        id: 4,
        name: "Grace Mushi",
        country: "Tanzania",
        city: "Arusha",
        category: "Tourism & Travel",
        service: "Tourism",
        interest: "Safari",
        languages: ["Swahili", "English"],
        rating: 4.9,
        reviews: 156,
        image: "https://i.pravatar.cc/300?img=49",
        status: "online",
        bio: "I am a local tourism guide helping visitors explore safari destinations and wildlife.",
    },
    {
        id: 5,
        name: "David Mwangi",
        country: "Tanzania",
        city: "Dar es Salaam",
        category: "Real Estate",
        service: "Property Viewing",
        interest: "Apartments",
        languages: ["Swahili", "English"],
        rating: 4.8,
        reviews: 82,
        image: "https://i.pravatar.cc/300?img=33",
        status: "online",
        bio: "I help international clients inspect apartments and understand property locations before investing.",
    },
];