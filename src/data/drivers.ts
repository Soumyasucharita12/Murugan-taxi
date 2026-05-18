export interface Driver {
  id: number;
  name: string;
  experience: number;
  rating: number;
  price: number;
  photo: string;
  vehicle: string;
}

const anonPhotos = [
  "/src/assets/id-anon-1.jpg",
  "/src/assets/id-anon-2.jpg",
  "/src/assets/id-anon-3.jpg",
];

export const drivers: Driver[] = [
  { id: 1, name: "Rajesh Kumar", experience: 12, rating: 4.9, price: 500, photo: anonPhotos[0], vehicle: "Sedan" },
  { id: 2, name: "Suresh Babu", experience: 8, rating: 4.7, price: 450, photo: anonPhotos[1], vehicle: "SUV" },
  { id: 3, name: "Karthik Rajan", experience: 15, rating: 5.0, price: 600, photo: anonPhotos[2], vehicle: "Sedan" },
  { id: 4, name: "Vijay Anand", experience: 6, rating: 4.5, price: 400, photo: anonPhotos[0], vehicle: "Mini Bus" },
  { id: 5, name: "Arjun Prasad", experience: 10, rating: 4.8, price: 550, photo: anonPhotos[1], vehicle: "SUV" },
  { id: 6, name: "Manoj Kumar", experience: 9, rating: 4.6, price: 480, photo: anonPhotos[2], vehicle: "Sedan" },
  { id: 7, name: "Senthil Vel", experience: 14, rating: 4.9, price: 580, photo: anonPhotos[0], vehicle: "Mini Bus" },
  { id: 8, name: "Dinesh Raja", experience: 7, rating: 4.4, price: 420, photo: anonPhotos[1], vehicle: "Sedan" },
  { id: 9, name: "Ganesh Mani", experience: 11, rating: 4.7, price: 520, photo: anonPhotos[2], vehicle: "SUV" },
  { id: 10, name: "Pradeep Raj", experience: 5, rating: 4.3, price: 380, photo: anonPhotos[0], vehicle: "Sedan" },
  { id: 11, name: "Balaji Subram", experience: 13, rating: 4.8, price: 560, photo: anonPhotos[1], vehicle: "Mini Bus" },
  { id: 12, name: "Ramesh Kannan", experience: 16, rating: 5.0, price: 650, photo: anonPhotos[2], vehicle: "SUV" },
];
