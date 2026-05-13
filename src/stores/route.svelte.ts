// Router minimalista — evita instalar svelte-routing y mantiene bundle chico
export type Route = 'SelectContact' | 'EnterAmount' | 'ConfirmPayment' | 'Voucher';

function createRouteStore() {
  let current = $state<Route>('SelectContact');
  let history = $state<Route[]>([]);

  return {
    get current() {
      return current;
    },
    navigate(route: Route) {
      history.push(current);
      current = route;
    },
    goBack() {
      const prev = history.pop();
      if (prev) current = prev;
    },
    reset(route: Route = 'SelectContact') {
      history = [];
      current = route;
    },
  };
}

export const router = createRouteStore();
