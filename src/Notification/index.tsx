import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import './index.less';
import { createRoot } from 'react-dom/client';
import { notificationHeight, notificationMarginTop } from './const';
import closeIcon from '../assets/close.svg';
interface INotificationOptions {
  // todo 实现延迟关闭
  /** 延迟关闭时间，单位 ms，不传不会自动关闭 */
  duration?: number;
  onClose?: () => void;
  description: React.ReactNode;
}

const createContainer = (id: string) => {
  const targetId = `z-notifacation-${id}`
  let div = document.querySelector(`#${targetId}`);
  if (div) {
    return div;
  }
  div = document.createElement('div');
  div.setAttribute('id', targetId);
  div.setAttribute('class', 'z-notifacation');
  document.body.appendChild(div);
  return div;
}

interface NotificationProps {
  children: React.ReactNode;
  container: Element;
  index: number;
  onDelete: (idx: number) => void;
}

const Notification = (props: NotificationProps) => {
  const { children, container, index = 0, onDelete } = props;
  const styles = useMemo(() => {
    const top = `${notificationMarginTop + index * (notificationMarginTop + notificationHeight) }px`;
    const height = `${notificationHeight}px`;
    return {
      top,
      height,
    }
  }, [index]);
  return createPortal((
    <div className="z-notifacation-wrapper" style={styles}>
      <img className="z-notifacation-wrapper-close" src={closeIcon} onClick={() => onDelete(index)} />
      {children}
    </div>
  ), container);
}


interface NotificationManagerProps {
  container: Element;
  setNotify: any;
}
const NotificationManager = (props: NotificationManagerProps) => {
  const { container, setNotify } = props;
  const [notifacations, setNotifacations] = useState<any[]>([]);
  const addNotify = useCallback((data: any) => {
    setNotifacations(preveData => [
      ...preveData,
      data,
    ]);
  }, []);
  const deleteNotify = useCallback((idx: number) => {
    setNotifacations(preveData => {
      const temp = [...preveData];
      temp.splice(idx, 1);
      return temp;
    });
  }, []);
  useEffect(() => {
    setNotify((data: INotificationOptions) => addNotify(data));
  }, [setNotify]);
  return (
    <>
     {notifacations.map((_, index) => (
      <Notification index={index} key={_.id} onDelete={deleteNotify} container={container}>{_.children}</Notification>
    ))}
    </>

  )
}

let openNotification: any = null;

const container = createContainer('id');
const root = createRoot(container);
root.render(<NotificationManager container={container} setNotify={(fn: any) => openNotification = fn} />)

// class NotificationController {
//   private notifacations: any[] = [];

//   open(options: INotificationOptions) {
//     const { duration, onClose, description } = options;
//     const id = Date.now().toString();
//     const container = createContainer(id);
//     const root = createRoot(container);
//     this.notifacations.push({
//       id,
//       component: root,
//     });
//     root.render(<Notification container={container}>{description}</Notification>);
//     if (duration) {
//       setTimeout(() => {
//         root.unmount();
//         const index = this.notifacations.findIndex(_ => _.id === id);
//         if (index !== -1) {
//           this.notifacations.splice(index, 1);
//         }
//         if (container.parentNode === document.body) {
//           document.body.removeChild(container);
//         }
//         onClose?.();
//       }, duration);
//     }

//   }
// }
// export const notifacation = new NotificationController();
export const notifacation = {
  open: (options: INotificationOptions) => openNotification({
    ...options,
    children: options.description
  })
};

export default Notification;

