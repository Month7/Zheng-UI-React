/* eslint-disable max-lines-per-function */
import React, {
  Children,
  ReactNode,
  useRef,
  useImperativeHandle,
  forwardRef,
  useCallback,
  useState,
  useEffect,
  useMemo
} from 'react';
import './index.less';
// import styles from './index.less';

interface IProps {
  children: ReactNode;
  afterChange?: (newIndex: number) => void;
  className?: string;
  height: string;
  width: number;
}

const StartPage = 0;
/** 动画切换时间，单位 ms */
const SpeedTime = 500;
// TODO 完成支持懒加载轮播图
const Carousel = forwardRef((props: IProps, ref) => {
  const { children, afterChange, className, height, width } = props;
  const childrenArr = Children.toArray(children);
  const [active, setActive] = useState(StartPage);
  const childs: ReactNode[] = useMemo(() => {
    if (!Array.isArray(childrenArr)) {
      return childrenArr;
    }
    if (childrenArr.length <= 10) {
      return childrenArr;
    }
    console.log('=== here ===', active);
    return childrenArr.slice(active, active + 10)
  }, [childrenArr, active]);
  console.log('==== children ====', childs);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const goTo = useCallback(
    (page: number, withAnimation = false) => {
      if (containerRef.current) {
        if (withAnimation) {
          containerRef.current.style.transitionProperty = 'all';
        } else {
          containerRef.current.style.transitionProperty = 'none';
        }
        containerRef.current.style.transform = `translate3d(${-width * page}px, 0, 0)`;
      }
    },
    [width]
  );
  useEffect(() => {
    afterChange?.(active);
  }, [active, afterChange]);
  const onNextPageClick = useCallback(() => {
    if (containerRef.current) {
      if (isAnimating) {
        return;
      }
      setIsAnimating(true);
      const newActive = active + 1;
      goTo(newActive, true);
      // 处理边界情况
      if (newActive === childrenArr?.length) {
        // 滚动到最后一张轮播图，此时先将第一张加在最后一张后面
        // 称为 n + 1 张，先滚动到 n + 1 张，再取消动画切换到第 1 张
        setActive(StartPage);
        setTimeout(() => {
          // 动画结束后归位
          if (containerRef.current) {
            goTo(StartPage, false);
            setIsAnimating(false);
          }
        }, SpeedTime);
      } else {
        setActive(newActive);
        setTimeout(() => {
          setIsAnimating(false);
        }, SpeedTime);
      }
    }
  }, [setActive, active, childrenArr, setIsAnimating, isAnimating, goTo]);
  const onPrevPageClick = useCallback(() => {
    if (containerRef.current) {
      if (isAnimating) {
        return;
      }
      const newActive = active - 1;
      setIsAnimating(true);
      goTo(newActive, true);
      if (newActive < StartPage) {
        // 滚动到第一张轮播图 此时先将最后一张加在第一张前面
        // 称为 n - 1 张，先滚动到 n - 1 张，再取消动画切换到最后一张
        setActive(childrenArr?.length - 1);
        setTimeout(() => {
          // 动画结束后归位
          goTo(childrenArr?.length - 1, false);
          setIsAnimating(false);
        }, SpeedTime);
      } else {
        setActive(newActive);
        setTimeout(() => {
          setIsAnimating(false);
        }, SpeedTime);
      }
    }
  }, [setActive, active, childrenArr, isAnimating, goTo]);
  useImperativeHandle(ref, () => ({
    next: onNextPageClick,
    prev: onPrevPageClick,
    goTo
  }));
  return (
    <div className={`carousel-wrapper ${className}`} style={{ height, width: `${width}px` }}>
      <div className="carousel-container" ref={containerRef}>
        <div className="carousel-item" style={{ left: `${(StartPage - 1) * width}px` }}>
          {childs?.[childs?.length - 1]}
        </div>
        {childs.map((_, index) => {
          return (
            <div key={index} className="carousel-item" style={{ left: `${index * width}px` }}>
              {_}
            </div>
          )
        }) as unknown as any}
        {/* {Children.map(children, (child, index) => (
          <div className="carousel-item" style={{ left: `${index * width}px` }}>
            {child}
          </div>
        ))} */}
        <div className="carousel-item" style={{ left: `${childs?.length * width}px` }}>
          {childs?.[0]}
        </div>
      </div>
    </div>
  );
});

export default Carousel;