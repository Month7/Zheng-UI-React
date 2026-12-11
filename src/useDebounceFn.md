# useDebounceFn

## 延迟后调用

频繁调用 run，但只会在所有点击完成 1000ms 后执行一次相关函数。

<code src="./hooks/useDebounceFn/demo/basic.tsx"></code>

## 只在延迟前调用

频繁调用 run，执行一次相关函数后，等待所有点击完成 1000ms 后允许执行下一次。

<code src="./hooks/useDebounceFn/demo/onlyLeading.tsx"></code>

## 延迟前后均调用

频繁调用 run，执行一次相关函数后，等待所有点击完成 1000ms 后再一次执行。

<code src="./hooks/useDebounceFn/demo/leading.tsx"></code>
