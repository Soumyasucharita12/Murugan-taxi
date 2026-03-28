export interface Driver {
  id: number;
  name: string;
  experience: number;
  rating: number;
  price: number;
  photo: string;
  vehicle: string;
}

export const drivers: Driver[] = [
  { id: 1, name: "Rajesh Kumar", experience: 12, rating: 4.9, price: 500, photo: "https://i.pravatar.cc/200?img=11", vehicle: "Sedan" },
  { id: 2, name: "Suresh Babu", experience: 8, rating: 4.7, price: 450, photo: "https://i.pravatar.cc/200?img=12", vehicle: "SUV" },
  { id: 3, name: "Karthik Rajan", experience: 15, rating: 5.0, price: 600, photo: "https://i.pravatar.cc/200?img=13", vehicle: "Sedan" },
  { id: 4, name: "Vijay Anand", experience: 6, rating: 4.5, price: 400, photo: "https://i.pravatar.cc/200?img=14", vehicle: "Mini Bus" },
  { id: 5, name: "Arjun Prasad", experience: 10, rating: 4.8, price: 550, photo: "https://i.pravatar.cc/200?img=15", vehicle: "SUV" },
  { id: 6, name: "Manoj Kumar", experience: 9, rating: 4.6, price: 480, photo: "https://i.pravatar.cc/200?img=16", vehicle: "Sedan" },
  { id: 7, name: "Senthil Vel", experience: 14, rating: 4.9, price: 580, photo: "https://i.pravatar.cc/200?img=17", vehicle: "Mini Bus" },
  { id: 8, name: "Dinesh Raja", experience: 7, rating: 4.4, price: 420, photo: "https://i.pravatar.cc/200?img=18", vehicle: "Sedan" },
  { id: 9, name: "Ganesh Mani", experience: 11, rating: 4.7, price: 520, photo: "https://i.pravatar.cc/200?img=19", vehicle: "SUV" },
  { id: 10, name: "Pradeep Raj", experience: 5, rating: 4.3, price: 380, photo: "https://i.pravatar.cc/200?img=20", vehicle: "Sedan" },
  { id: 11, name: "Balaji Subram", experience: 13, rating: 4.8, price: 560, photo: "https://i.pravatar.cc/200?img=21", vehicle: "Mini Bus" },
  { id: 12, name: "Ramesh Kannan", experience: 16, rating: 5.0, price: 650, photo: "https://i.pravatar.cc/200?img=22", vehicle: "SUV" },
];
