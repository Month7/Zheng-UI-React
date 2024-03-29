# ReportTable 组件技术方案

## 概览

Todo...

## ReportTable 数据流向

![ReportTable 数据流向](./assets/image.png)

## 流程图

Todo...

## 代码结构

```
|- src
  |- adapter                         # 组件库适配层
    |- antd-preset                   # antd 版 ReportTable
      |- components
        |- GlobalActions.tsx         # 全局操作区
        |- Queries.tsx               # 查询区
        |- Table.tsx
      |- types.ts                    # 暴露给外部的类型
      |- useReportTable.tsx          # 功能入口，也是暴露给外部使用的入口
  |- core                            # 核心逻辑，与组件无关
    |- manager.tsx                   # Table 控制器逻辑
    |- pagination.tsx                # Table 分页器逻辑
    |- query.tsx                     # 查询区逻辑
    |- service.tsx                   # 数据层逻辑，管理 tableData
```

Todo...

## 生命周期

`hookManager` 中维护了生命周期管理器，在组件 mounted 时注册各个生命周期对应的 handler，在组件相应的生命周期调用 `hookManager.trigger` 触发对应的回调。

目前支持的生命周期：

| 生命周期方法         | 说明              | 备注 |
| -------------------- | ----------------- | ---- |
| onInit               | 组件初始化完成    |
| beforeRequest        | 发起请求前        |
| beforeActionCallBack | action 回调执行前 |
| onQueryValuesChange  | query 变化时      |
