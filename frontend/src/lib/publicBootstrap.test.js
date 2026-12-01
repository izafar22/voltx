import { publicBootstrap } from "./publicBootstrap";
test.each(["/login","/app/profile","/repairs/new","/unknown","/services"])("unmarked %s keeps client startup", path => {
  expect(publicBootstrap(path,null)).toEqual({hydrate:false});
});
test.each(["/","/services","/faq","/how-it-works"])("matching public %s can hydrate", path => {
  expect(publicBootstrap(path,path)).toEqual({hydrate:true,initialTheme:"light"});
});
test.each([["/login","/"],["/services","/"],["/services/","/services"],["/unknown","/unknown"],["/services",""]])("reject mismatched route %s marker %s", (path,marker) => {
  expect(()=>publicBootstrap(path,marker)).toThrow("Public HTML route");
});
