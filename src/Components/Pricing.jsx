// import React from "react";
// import {
//   Pricing_content,
//   Pricing_wrapper,
//   Top,
//   Mid,
//   Down,
// } from "./PricingStyle";

// const pricingCards = [
//   {
//     title: "Starter",
//     price: "$19/month",
//     features: ["Basic branding", "1 project", "Email support"],
//   },
//   {
//     title: "Pro",
//     price: "$86/month",
//     features: ["Advanced branding", "Up to 5 projects", "Priority support"],
//   },
//   {
//     title: "Advanced",
//     price: "$49/month",
//     features: ["Custom solutions", "Unlimited projects", "Dedicated manager"],
//   },
// ];

// const Pricing = () => {
//   return (
//     <Pricing_content>
//       <Pricing_wrapper>
//         <Top>
//           <div className="topleft">
//             <div className="topleft1">Pricing</div>
//             <div className="topleft2">
//               <h1>Our pricing is clear and transparent</h1>
//             </div>
//           </div>
//           <div className="topright">
//             <p>
//               No hidden fees, no surprises -- just honest pricing built to scale
//               with your business
//             </p>
//           </div>
//         </Top>
//         <Mid>
//           <div className="date">
//             <div className="month">Monthly</div>
//             <div className="year">Yearly</div>
//           </div>
//         </Mid>
//         <Down>
//           <div className="pricing_cards">
//             {pricingCards.map((card) => (
//               <div
//                 className={`pricing_card${card.highlight ? " highlight" : ""}`}
//               >
//                 <div className="card_title">{card.title}</div>
//                 <div className="card_price">{card.price}</div>
//                 <ul className="card_features">
//                   {card.features.map((feature) => (
//                     <li >{feature}</li>
//                   ))}
//                 </ul>
//                 <button className="card_btn">Choose Plan</button>
//               </div>
//             ))}
//           </div>
//         </Down>
//       </Pricing_wrapper>
//     </Pricing_content>
//   );
// };

// export default Pricing;
