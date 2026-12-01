import { LogOut } from "lucide-react";

export const GENDER_OPTIONS = [
    {
        label: "Pria",
        value: "male",
    },
    {
        label: "Wanita",
        value: "female",
    },
] as const;

export const COUNTRY_CODE_OPTIONS = [
    {
        label: "+60",
        value: "my",
        icon: "https://flags.restcountries.com/v5/w640/my-4x3.png",
    },
    {
        label: "+61",
        value: "au",
        icon: "https://flags.restcountries.com/v5/w640/au-4x3.png",
    },
    {
        label: "+62",
        value: "id",
        icon: "https://flags.restcountries.com/v5/w640/id-4x3.png",
    },
    {
        label: "+63",
        value: "ph",
        icon: "https://flags.restcountries.com/v5/w640/ph-4x3.png",
    },
    {
        label: "+64",
        value: "nz",
        icon: "https://flags.restcountries.com/v5/w640/nz-4x3.png",
    },
    {
        label: "+65",
        value: "sg",
        icon: "https://flags.restcountries.com/v5/w640/sg-4x3.png",
    },
] as const;

export const NAVBAR_DROPDOWN_MENU = [
    {
        label: "Kategori",
        path: "#",
    },
    {
        label: "Profil Saya",
        path: "#",
    },
    {
        label: "Kelas Saya",
        path: "#",
    },
    {
        label: "Pesanan Saya",
        path: "#",
    },
    {
        label: "Keluar",
        path: "#",
        icon: LogOut,
        isDanger: true,
    },
];

export const COURSE_CATEGORY_OPTIONS = [
    {
        label: "Pemasaran",
        value: "marketing",
    },
    {
        label: "Desain",
        value: "design",
    },
    {
        label: "Pengembangan Diri",
        value: "self-development",
    },
    {
        label: "Bisnis",
        value: "business",
    },
] as const;

export const COURSE_FILTER_OPTIONS = [
    {
        label: "Semua Kelas",
        value: "all",
    },
    ...COURSE_CATEGORY_OPTIONS,
];

export const FOOTER_NAVIGATION = [
    {
        title: "Kategori",
        links: [
            {
                label: "Digital & Teknologi",
                path: "#",
            },
            {
                label: "Pemasaran",
                path: "#",
            },
            {
                label: "Manajemen Bisnis",
                path: "#",
            },
            {
                label: "Pengembangan Diri",
                path: "#",
            },
            {
                label: "Desain",
                path: "#",
            },
        ],
    },
    {
        title: "Perusahaan",
        links: [
            {
                label: "Tentang Kami",
                path: "#",
            },
            {
                label: "FAQ",
                path: "#",
            },
            {
                label: "Kebijakan Privasi",
                path: "#",
            },
            {
                label: "Ketentuan Layanan",
                path: "#",
            },
            {
                label: "Bantuan",
                path: "#",
            },
        ],
    },
    {
        title: "Komunitas",
        links: [
            {
                label: "Tips Sukses",
                path: "#",
            },
            {
                label: "Blog",
                path: "#",
            },
        ],
    },
];

export const SOCIAL_LINKS = [
    {
        name: "instagram",
        path: "#",
        icon: "/icons/instagram.svg",
    },
    {
        name: "facebook",
        path: "#",
        icon: "/icons/facebook.svg",
    },
    {
        name: "linkedIn",
        path: "#",
        icon: "/icons/linkedIn.svg",
    },
    {
        name: "threads",
        path: "#",
        icon: "/icons/threads.svg",
    },
];
