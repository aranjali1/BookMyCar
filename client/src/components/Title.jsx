import React from 'react'

const Title = ({ title, subtitle, align = 'center' }) => {
  const alignment = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'

  return (
    <div className={`${alignment} space-y-2`}>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
        {title}
      </h1>
      <p className="text-gray-400 text-base sm:text-lg">
        {subtitle}
      </p>
    </div>
  )
}

export default Title
