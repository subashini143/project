var app = angular.module('employeeApp', []);

// Custom filter to assign badge colors based on department
app.filter('departmentClass', function() {
  return function(input) {
    switch(input.toLowerCase()) {
      case 'it': return 'it';
      case 'hr': return 'hr';
      case 'finance': return 'finance';
      case 'marketing': return 'marketing';
      case 'design': return 'design';
      case 'operations': return 'operations';
      case 'support': return 'support';
      default: return '';
    }
  }
});

app.controller('EmployeeController', function($scope, $http) {
  $scope.employees = [];
  $scope.searchTerm = '';
  
  // Pagination
  $scope.currentPage = 1;
  $scope.pageSize = 6;

  $http.get('employees.json').then(function(response) {
    $scope.employees = response.data;
  });

  $scope.totalPages = function() {
    return Math.ceil($scope.employees.filter(emp => {
      const term = $scope.searchTerm.toLowerCase();
      return emp.name.toLowerCase().includes(term) || 
             emp.position.toLowerCase().includes(term) ||
             emp.department.toLowerCase().includes(term);
    }).length / $scope.pageSize);
  };

  $scope.prevPage = function() {
    if($scope.currentPage > 1) $scope.currentPage--;
  };

  $scope.nextPage = function() {
    if($scope.currentPage < $scope.totalPages()) $scope.currentPage++;
  };
});
