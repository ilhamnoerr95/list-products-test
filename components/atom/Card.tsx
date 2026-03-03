import React from "react";

interface ICardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card = (props: ICardProps) => {
  const { children, className, onClick } = props;
  return (
    <div
      className={`bg-white rounded-2xl shadow-md p-6 border border-gray-200 ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
