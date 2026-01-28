import React from 'react'

export const Purchase = ({ onClose }: { onClose: () => void }) => {

    const tableData = [{
        Sno:1,
        plan:"Basic",
        paymentDate:"2023-01-15",
        paymentID:"PAY12345",
        paymentType:"Credit Card",   
        amount:"$49.99"

    },
  {
    Sno: 2,
    plan: "Pro",
    paymentDate: "2023-03-10",
    paymentID: "PAY67890",
    paymentType: "UPI",
    amount: "$99.99",
  },
  {
    Sno: 3,
    plan: "Enterprise",
    paymentDate: "2023-05-05",
    paymentID: "PAY11223",
    paymentType: "Net Banking",
    amount: "$199.99",
  },
{
    Sno: 4,
    plan: "Basic",
    paymentDate: "2023-06-15",
    paymentID: "PAY33445",
    paymentType: "Credit Card ",
    amount: "$49.99",
}];
  return (
    <div className="w-120 h-90  bg-white border-white rounded shadow-lg  -translate-x-2/3 ">
      <div className="flex justify-between items-center mb-2 ">
        <h1 className="font-bold text-[#005E77]">Purchase History</h1>
        <button
  onClick={onClose}
  className="text-gray-500 hover:scale-110 transition cursor-pointer"
  aria-label="Close"
>
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 0C4.42857 0 0 4.42857 0 10C0 15.5714 4.42857 20 10 20C15.5714 20 20 15.5714 20 10C20 4.42857 15.5714 0 10 0ZM13.8571 15L10 11.1429L6.14286 15L5 13.8571L8.85714 10L5 6.14286L6.14286 5L10 8.85714L13.8571 5L15 6.14286L11.1429 10L15 13.8571L13.8571 15Z"
      fill="url(#paint0_linear_1589_235)"
    />
    <defs>
      <linearGradient
        id="paint0_linear_1589_235"
        x1="0"
        y1="0"
        x2="1.85032"
        y2="21.5578"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#005E77" />
        <stop offset="1" stopColor="#002477" />
      </linearGradient>
    </defs>
  </svg>
</button>

        
      </div>
 <div>
<table className="table-auto w-full border-collapse h-full ">
                <thead>
                    <tr className="bg-[linear-gradient(180deg,rgba(0,94,119,1)_18%,rgba(0,36,119,1)_50%)] text-white text-sm">
                        <th>S.No</th>
                        <th>Plan</th>
                        <th>Payment Date</th>  
                        <th>Payment ID</th> 
                        <th>Payment Type</th>
                        <th>Amount</th>
                        
                    </tr>
                </thead>
                <tbody> 
                    {tableData.map((data) => (
                        <tr key={data.Sno} className="text-center text-sm ">
                            <td className="p-2">{data.Sno}</td> 
                            <td className="p-2">{data.plan}</td>
                            <td className="p-2">{data.paymentDate}</td>
                            <td className="p-2">{data.paymentID}</td>
                            <td className="p-2">{data.paymentType}</td>
                            <td className="p-2">{data.amount}</td>  
                        </tr>
                    ))}
                </tbody>    
                </table>
      </div>
  <div className="pt-16  ">
      <button
        onClick={onClose} className='bg-[white] border border-[linear-gradient(180deg,rgba(0,94,119,1)_8%,rgba(0,36,119,1)_50%)] 
               text-black px-2 py-1  rounded  cursor-pointer text-sm items-center' >
Back
      </button>
     
    </div>
    </div>
    
  );
};

