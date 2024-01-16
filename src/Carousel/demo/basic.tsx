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
        <div>
          <h3 style={contentStyle}>1</h3>
        </div>
        <div>
          <h3 style={contentStyle}>2</h3>
        </div>
        <div>
          <h3 style={contentStyle}>3</h3>
        </div>
        <div>
          <h3 style={contentStyle}>4</h3>
        </div>
      </Carousel>
      <div onClick={() => goNext()}>下一页</div>
      <div onClick={() => goPrev()}>上一页</div>
    </>
  )
}
