
const resizeObserverLoopErrRe = /^ResizeObserver loop limit exceeded/;

const ignoreResizeObserverError = (event) => {
  if (resizeObserverLoopErrRe.test(event.message)) {
    event.stopImmediatePropagation();
  }
};

window.addEventListener('error', ignoreResizeObserverError);