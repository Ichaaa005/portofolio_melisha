/**
 * Personal information for the portfolio.
 * Replace the placeholder values with your own. Email and location may be
 * left empty; the UI hides empty details and uses the contact form instead.
 */
export type Personal = {
  fullName: string;
  nickname: string;
  title: string;
  profileImage: string;
  email: string;
  location: string;
  availability: string;
};

// BAGIAN INI UNTUK EDIT ISI DATA PERSONAL
export const personal: Personal = {
  fullName: "Melisha Ayu",
  nickname: "Melisha",
  title: "Web Developer",
  profileImage: "/images/profile/me.jpg",
  email: "",
  location: "",
  availability: "Terbuka untuk kolaborasi",
};
