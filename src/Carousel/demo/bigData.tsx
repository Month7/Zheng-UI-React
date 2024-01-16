import React, { useRef } from 'react';
import { Carousel } from 'zheng-ui-react';

const contentStyle: React.CSSProperties = {
  margin: 0,
  height: '160px',
  color: '#fff',
  lineHeight: '160px',
  textAlign: 'center',
  background: '#364d79',
};

const count = 100000;
const arr = new Array(count).fill(Math.random());

export default () => {
  const carouselRef = useRef<any>(null);
  const onChange = (currentSlide: number) => {
    console.log(currentSlide);
  };
  const goNext = () => {
    carouselRef?.current?.next();
  }
  const goPrev = () => {
    carouselRef?.current?.prev();
  }
  return (
    <>
      <Carousel ref={carouselRef} height="160px" width={900} afterChange={onChange}>
        {arr.map((_, index) => (
          <h3 key={index} style={contentStyle}>{index + 1}</h3>
        ))}
      </Carousel>
      <div onClick={() => goNext()}>下一页</div>
      <div onClick={() => goPrev()}>上一页</div>
    </>
  )
}
