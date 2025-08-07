import { CommonActions, StackActions } from "@react-navigation/native";

/*
Since we are handling navigation outside a React component, 
we need a way to perform navigation actions from anywhere. 
We can create a NavigationService to manage this.
*/
let navigator;

function setTopLevelNavigator(navigatorRef) {
  navigator = navigatorRef;
}

function navigate(name, params) {
  navigator?.dispatch(
    CommonActions.navigate({
      name,
      params,
    })
  );
}

function replace(name, params) {
  navigator?.dispatch(StackActions.replace(name, params));
}

function goBack() {
  navigator?.dispatch(CommonActions.goBack());
}

function resetTo(name, params) {
  navigator?.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name, params }],
    })
  );
}

function resetToSome(name, params) {
  navigator?.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [
        {
          name,
          state: params?.screen
            ? {
                routes: [{ name: params.screen }],
              }
            : undefined,
        },
      ],
    })
  );
}

export default {
  navigate,
  setTopLevelNavigator,
  replace,
  goBack,
  resetTo,
  resetToSome,
};
