import assignClassNames from 'classnames';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import closeIcon from '../assets/close.svg';
import {
  CLOSE_ANIMATION_DURATION,
  DEFAULT_DURATION,
  NOTIFICATION_HEIGHT,
  NOTIFICATION_MARGIN_TOP,
} from './const';
import './index.less';

enum AnimationNameEnum {
  SlideIn = 'slidein',
  SlideOut = 'slideout',
}

type Fn = (p?: any) => void;

type INotificationOptions = {
  /** 延迟关闭时间，单位 ms，不传或传 0 不会自动关闭，默认 5 s */
  duration?: number;
  onClose?: () => void;
  description: React.ReactNode;
  key: string;
};

const createContainer = (id: string) => {
  const targetId = `z-notification-${id}`;
  let div = document.querySelector(`#${targetId}`);
  if (div) {
    return div;
  }
  div = document.createElement('div');
  div.setAttribute('id', targetId);
  div.setAttribute('class', 'z-notification');
  document.body.appendChild(div);
  return div;
};

interface NotificationProps {
  children: React.ReactNode;
  container: Element;
  index: number;
  onDelete: (idx: number) => void;
  onClose?: () => void;
  duration?: number;
}

const prefixCls = 'z-notification-wrapper';

const Notification = (props: NotificationProps) => {
  const {
    children,
    container,
    index = 0,
    onDelete: onDeleteProp,
    onClose,
    duration = DEFAULT_DURATION,
  } = props;
  const [animationName, setAnimationName] = useState(AnimationNameEnum.SlideIn);
  const classNames = useMemo(
    () => assignClassNames(`${prefixCls}-${animationName}`, prefixCls),
    [animationName],
  );
  const styles = useMemo(() => {
    const top = `${
      NOTIFICATION_MARGIN_TOP +
      index * (NOTIFICATION_MARGIN_TOP + NOTIFICATION_HEIGHT)
    }px`;
    const height = `${NOTIFICATION_HEIGHT}px`;
    return {
      top,
      height,
    };
  }, [index]);
  const onDelete = useCallback(() => {
    setAnimationName(AnimationNameEnum.SlideOut);
    // todo 这样有多个定时器时有概率冲突，或考虑使用 window.animationend event
    setTimeout(() => {
      onDeleteProp?.(index);
    }, CLOSE_ANIMATION_DURATION);
  }, [onDeleteProp, index, setAnimationName]);
  useEffect(() => {
    // 延迟关闭
    if (duration) {
      setTimeout(() => {
        onDelete?.();
      }, duration);
    }
    // 关闭回调
    return () => {
      onClose?.();
    };
  }, []);
  return createPortal(
    <div className={classNames} style={styles}>
      <img
        className="z-notification-wrapper-close"
        src={closeIcon}
        onClick={() => onDelete()}
      />
      {children}
    </div>,
    container,
  );
};

interface NotificationManagerProps {
  container: Element;
  setNotify: (p?: Fn) => void;
  setClose: (p?: Fn) => void;
}
const NotificationManager = (props: NotificationManagerProps) => {
  const { container, setNotify, setClose } = props;
  const [notifacations, setNotifacations] = useState<INotificationOptions[]>(
    [],
  );
  const addNotify = useCallback((data: INotificationOptions) => {
    setNotifacations((preveData) => [...preveData, data]);
  }, []);
  const deleteNotify = useCallback((idx: number) => {
    setNotifacations((preveData) => {
      const temp = [...preveData];
      temp.splice(idx, 1);
      return temp;
    });
  }, []);
  useEffect(() => {
    // init notify
    setNotify((data: INotificationOptions) => addNotify(data));
    setClose((key: string) => {
      const target = notifacations.findIndex((_) => _.key === key);
      if (target !== -1) {
        deleteNotify(target);
      }
    });
  }, [setNotify, setClose, notifacations]);
  return (
    <>
      {notifacations.map((_, index) => (
        <Notification
          index={index}
          key={_.key}
          duration={_.duration}
          onDelete={deleteNotify}
          onClose={_.onClose}
          container={container}
        >
          {_.description}
        </Notification>
      ))}
    </>
  );
};

let openNotification: ((p: INotificationOptions) => void) | null = null;
let closeNotification: ((key?: string) => void) | null = null;

export const notification = {
  open: (options: INotificationOptions) => {
    const target = document.querySelector('#z-notification-id');
    if (!target) {
      const container = createContainer('id');
      const root = createRoot(container);
      root.render(
        <NotificationManager
          container={container}
          setClose={(fn?: Fn) => {
            closeNotification = fn!;
          }}
          setNotify={(fn?: Fn) => (openNotification = fn!)}
        />,
      );
    }
    setTimeout(() => {
      openNotification?.({
        ...options,
      });
    }, 0);
  },
  close: (key: string) => {
    closeNotification?.(key);
  },
};

export default Notification;
